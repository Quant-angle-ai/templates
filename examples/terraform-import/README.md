# Terraform import and re-import diff (recorded on the live site)

A small, real run of [Quantangle](https://quantangle.ai)'s Terraform import, followed by a re-import of a changed file. Nothing here is mocked: the screenshots and `recording.mp4` were captured on 2026-12-24 from the live, signed-out editor at https://quantangle.ai/editor, driven with a browser script.

Guide: [Terraform to architecture diagram](https://quantangle.ai/use-cases/terraform-to-diagram).

## Files

| File | What it is |
| --- | --- |
| [`before.tf`](before.tf) | 5 resources: VPC, subnet, security group, EC2 instance, S3 bucket (a small file written for this example) |
| [`after.tf`](after.tf) | `before.tf` plus one `aws_db_instance` that references the security group |
| [`1-first-import.png`](1-first-import.png) | Editor right after importing `before.tf` |
| [`2-reimport-drift.png`](2-reimport-drift.png) | Editor right after importing `after.tf` over it |
| [`recording.mp4`](recording.mp4) | Screen recording of both imports |

## Steps

1. Open https://quantangle.ai/editor (no sign-in needed).
2. File, Import, **Infrastructure** tab, paste `before.tf`, Import.
3. Import report: `Came through: 6 nodes, 1 edge, 3 groups, 6 labels.`
4. Click Done, then repeat File, Import, Infrastructure with `after.tf`.
5. Import report: **`drift: +1 node, +1 edge`**, `Came through: 7 nodes, 2 edges, 3 groups, 7 labels.`

On the second import the nodes already on the canvas keep their positions, and only the new database is placed.

## What this does and does not show

- It compares the two `.tf` **files** (the one the diagram was imported from and the new one). It does not read Terraform state or a live cloud account.
- The diff is shown as a summary line in the import report (counts of added and removed nodes and edges), not as a node-by-node visual overlay.
- Only the "file changed" case was run and recorded. The identical-file case was not.
- The node and edge counts come from the importer's own report, as Quantangle's classifier groups resources (for example the region and VPC become groups). Not every reference becomes an edge.
- A CI version of the same check (GitHub Action and CLI) is described in the guide above. It was not part of this recording.
