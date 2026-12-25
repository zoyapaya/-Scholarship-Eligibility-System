from django.urls import path

from .views import (
    ApplicationDetailView,
    ApplicationReviewListView,
    ApplicationStatsView,
    CreateApplicationView,
    MyApplicationsView,
    ReevaluateApplicationView,
    ScoreApplicationView,
    UpdateApplicationStatusView,
)

urlpatterns = [
    path("", CreateApplicationView.as_view(), name="application-create"),
    path("mine/", MyApplicationsView.as_view(), name="application-mine"),
    path("review/", ApplicationReviewListView.as_view(), name="application-review-list"),
    path("stats/", ApplicationStatsView.as_view(), name="application-stats"),
    path("<int:pk>/reevaluate/", ReevaluateApplicationView.as_view(), name="application-reevaluate"),
    path("<int:pk>/status/", UpdateApplicationStatusView.as_view(), name="application-status"),
    path("<int:pk>/score/", ScoreApplicationView.as_view(), name="application-score"),
    path("<int:pk>/", ApplicationDetailView.as_view(), name="application-detail"),
]