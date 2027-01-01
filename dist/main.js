import * as core from '@actions/core';
import GitHubClient from './client.js';
/// domain logic
export async function run({ token, owner, repo, pullRequestNumber, mergeMethod, withApprove, }) {
    if (mergeMethod) {
        switch (mergeMethod) {
            case 'MERGE':
            case 'REBASE':
            case 'SQUASH':
                // OK
                break;
            default:
                core.error(`Unsupported Merge Method: ${mergeMethod}`);
                throw new Error();
        }
    }
    const client = new GitHubClient(token);
    const resp = await client.findPullRequestId({
        owner,
        repo,
        number: pullRequestNumber,
    });
    if (resp) {
        const { id, state, reviews } = resp;
        if (state !== 'OPEN') {
            core.warning(`target pull request state: ${state}`);
            return;
        }
        core.info(`target pull request id: ${id}`);
        if (id) {
            if (withApprove && reviews.nodes.length > 0) {
                const reviewId = reviews.nodes[0].id;
                client.approvePullRequestReview({
                    pullRequestId: id,
                    reviewId,
                });
                await client.enableAutoMerge({
                    pullRequestId: id,
                    ...(mergeMethod ? { mergeMethod: mergeMethod } : {}),
                });
            }
        }
    }
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibWFpbi5qcyIsInNvdXJjZXMiOlsiLi4vc3JjL21haW4udHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUEsT0FBTyxLQUFLLElBQUksTUFBTSxlQUFlLENBQUM7QUFDdEMsT0FBTyxZQUFrQyxNQUFNLGFBQWEsQ0FBQztBQVc3RCxnQkFBZ0I7QUFDaEIsTUFBTSxDQUFDLEtBQUssVUFBVSxHQUFHLENBQUMsRUFDeEIsS0FBSyxFQUNMLEtBQUssRUFDTCxJQUFJLEVBQ0osaUJBQWlCLEVBQ2pCLFdBQVcsRUFDWCxXQUFXLEdBQ0o7SUFDUCxJQUFJLFdBQVcsRUFBRSxDQUFDO1FBQ2hCLFFBQVEsV0FBVyxFQUFFLENBQUM7WUFDcEIsS0FBSyxPQUFPLENBQUM7WUFDYixLQUFLLFFBQVEsQ0FBQztZQUNkLEtBQUssUUFBUTtnQkFDWCxLQUFLO2dCQUNMLE1BQU07WUFDUjtnQkFDRSxJQUFJLENBQUMsS0FBSyxDQUFDLDZCQUE2QixXQUFXLEVBQUUsQ0FBQyxDQUFDO2dCQUN2RCxNQUFNLElBQUksS0FBSyxFQUFFLENBQUM7UUFDdEIsQ0FBQztJQUNILENBQUM7SUFFRCxNQUFNLE1BQU0sR0FBRyxJQUFJLFlBQVksQ0FBQyxLQUFLLENBQUMsQ0FBQztJQUV2QyxNQUFNLElBQUksR0FBRyxNQUFNLE1BQU0sQ0FBQyxpQkFBaUIsQ0FBQztRQUMxQyxLQUFLO1FBQ0wsSUFBSTtRQUNKLE1BQU0sRUFBRSxpQkFBaUI7S0FDMUIsQ0FBQyxDQUFDO0lBRUgsSUFBSSxJQUFJLEVBQUUsQ0FBQztRQUNULE1BQU0sRUFBRSxFQUFFLEVBQUUsS0FBSyxFQUFFLE9BQU8sRUFBRSxHQUFHLElBQUksQ0FBQztRQUNwQyxJQUFJLEtBQUssS0FBSyxNQUFNLEVBQUUsQ0FBQztZQUNyQixJQUFJLENBQUMsT0FBTyxDQUFDLDhCQUE4QixLQUFLLEVBQUUsQ0FBQyxDQUFDO1lBQ3BELE9BQU87UUFDVCxDQUFDO1FBRUQsSUFBSSxDQUFDLElBQUksQ0FBQywyQkFBMkIsRUFBRSxFQUFFLENBQUMsQ0FBQztRQUUzQyxJQUFJLEVBQUUsRUFBRSxDQUFDO1lBQ1AsSUFBSSxXQUFXLElBQUksT0FBTyxDQUFDLEtBQUssQ0FBQyxNQUFNLEdBQUcsQ0FBQyxFQUFFLENBQUM7Z0JBQzVDLE1BQU0sUUFBUSxHQUFHLE9BQU8sQ0FBQyxLQUFLLENBQUMsQ0FBQyxDQUFDLENBQUMsRUFBRSxDQUFDO2dCQUNyQyxNQUFNLENBQUMsd0JBQXdCLENBQUM7b0JBQzlCLGFBQWEsRUFBRSxFQUFFO29CQUNqQixRQUFRO2lCQUNULENBQUMsQ0FBQztnQkFDSCxNQUFNLE1BQU0sQ0FBQyxlQUFlLENBQUM7b0JBQzNCLGFBQWEsRUFBRSxFQUFFO29CQUNqQixHQUFHLENBQUMsV0FBVyxDQUFDLENBQUMsQ0FBQyxFQUFFLFdBQVcsRUFBRSxXQUEwQixFQUFFLENBQUMsQ0FBQyxDQUFDLEVBQUUsQ0FBQztpQkFDcEUsQ0FBQyxDQUFDO1lBQ0wsQ0FBQztRQUNILENBQUM7SUFDSCxDQUFDO0FBQ0gsQ0FBQyJ9