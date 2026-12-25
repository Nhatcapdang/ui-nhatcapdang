import {
  blockFeedback,
  pageFeedback,
  type ActionResponse,
  type BlockFeedback,
  type PageFeedback,
} from "@/components/feedback/schema"
import myProfile from "@/my-profile.json"
import { App, Octokit } from "octokit"

export const owner = myProfile.owner
export const repo = myProfile.repo
const DocsCategory = "Docs Feedback"

let instance: Octokit | undefined

async function getOctokit(): Promise<Octokit> {
  if (instance) return instance

  const appId = process.env.GITHUB_APP_ID
  const privateKey = process.env.GITHUB_APP_PRIVATE_KEY?.replace(/\\n/g, "\n")

  if (!appId || !privateKey) {
    throw new Error(
      "No GitHub keys provided for Github app, docs feedback feature will not work."
    )
  }

  const app = new App({
    appId,
    privateKey,
  })

  const { data } = await app.octokit.request(
    "GET /repos/{owner}/{repo}/installation",
    {
      owner,
      repo,
      headers: {
        "X-GitHub-Api-Version": "2022-11-28",
      },
    }
  )

  instance = await app.getInstallationOctokit(data.id)
  return instance
}

interface RepositoryInfo {
  id: string
  discussionCategories: {
    nodes: {
      id: string
      name: string
    }[]
  }
}

let cachedDestination: RepositoryInfo | undefined

async function getFeedbackDestination() {
  if (cachedDestination) return cachedDestination
  const octokit = await getOctokit()

  const { repository }: { repository: RepositoryInfo } = await octokit.graphql(
    `
      query($owner: String!, $repo: String!) {
        repository(owner: $owner, name: $repo) {
          id
          discussionCategories(first: 25) {
            nodes { id name }
          }
        }
      }
    `,
    { owner, repo }
  )

  return (cachedDestination = repository)
}

export async function onPageFeedbackAction(
  feedback: PageFeedback
): Promise<ActionResponse> {
  "use server"
  feedback = pageFeedback.parse(feedback)
  const url = new URL(feedback.url)

  return createDiscussionThread(
    url.pathname,
    `[${feedback.opinion}] ${feedback.message}\n\n> Forwarded from user feedback.`
  )
}

export async function onBlockFeedbackAction(
  feedback: BlockFeedback
): Promise<ActionResponse> {
  "use server"
  feedback = blockFeedback.parse(feedback)
  const url = new URL(feedback.url)
  url.hash = feedback.blockId

  return createDiscussionThread(
    url.pathname,
    `> ${feedback.blockBody}\n\n${feedback.message}\n\n> [Forwarded from user feedback](${url.href}).`
  )
}

async function createDiscussionThread(
  subject: string,
  body: string
): Promise<ActionResponse> {
  const octokit = await getOctokit()
  const destination = await getFeedbackDestination()
  const category = destination.discussionCategories.nodes.find(
    (item) => item.name === DocsCategory
  )

  if (!category) {
    throw new Error(
      `Please create a "${DocsCategory}" category in GitHub Discussion`
    )
  }

  const title = `Feedback for ${subject}`
  const queryResult: {
    search: {
      nodes: { id: string; title: string; url: string }[]
    }
  } = await octokit.graphql(
    `
      query($searchQuery: String!) {
        search(type: DISCUSSION, query: $searchQuery, first: 10) {
          nodes {
            ... on Discussion { id, title, url }
          }
        }
      }
    `,
    {
      searchQuery: `"${title}" in:title repo:${owner}/${repo} author:@me`,
    }
  )

  const discussion = queryResult.search.nodes.find(
    (item) => item.title === title
  )

  if (discussion) {
    const result: {
      addDiscussionComment: {
        comment: { id: string; url: string }
      }
    } = await octokit.graphql(
      `
        mutation($body: String!, $discussionId: ID!) {
          addDiscussionComment(input: { body: $body, discussionId: $discussionId }) {
            comment { id, url }
          }
        }
      `,
      { body, discussionId: discussion.id }
    )

    return {
      githubUrl: result.addDiscussionComment.comment.url,
    }
  }

  const result: {
    createDiscussion: {
      discussion: { id: string; url: string }
    }
  } = await octokit.graphql(
    `
      mutation($repositoryId: ID!, $categoryId: ID!, $body: String!, $title: String!) {
        createDiscussion(input: { repositoryId: $repositoryId, categoryId: $categoryId, body: $body, title: $title }) {
          discussion { id, url }
        }
      }
    `,
    {
      repositoryId: destination.id,
      categoryId: category.id,
      body,
      title,
    }
  )

  return {
    githubUrl: result.createDiscussion.discussion.url,
  }
}
