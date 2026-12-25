import AppLayout from '../../components/layout/AppLayout.jsx'
import ApplicationReviewPage from '../officer/ApplicationReviewPage.jsx'

export default function CommitteeReviewPage() {
  // Reuse the officer view; permission allows COMMITTEE via IsCommittee
  return <ApplicationReviewPage />
}