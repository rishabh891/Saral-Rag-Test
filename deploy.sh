set -e

PROJECT_ID="commerce-473302"
REGION="asia-southeast1"

echo "Deployment start..."

gcloud run deploy rag-demo \
  --image gcr.io/$PROJECT_ID/rag-demo \
  --platform managed \
  --region $REGION \
  --no-allow-unauthenticated \
  --no-cpu-throttling \
  --min-instances 1 \
  --port 8081 \
   --env-vars-file env.yaml \

echo "✅ Deployment complete!"