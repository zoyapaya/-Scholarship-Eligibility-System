from rest_framework import serializers

from .models import Scholarship, EligibilityCriterion


class EligibilityCriterionSerializer(serializers.ModelSerializer):

    class Meta:
        model = EligibilityCriterion

        fields = [
            "id",
            "field_key",
            "label",
            "description",
            "data_type",
            "operator",
            "expected_value",
            "is_mandatory",
            "display_order",
        ]


class ScholarshipSerializer(serializers.ModelSerializer):

    eligibility_criteria = EligibilityCriterionSerializer(
        many=True,
        read_only=True
    )

    created_by_name = serializers.SerializerMethodField()

    class Meta:
        model = Scholarship

        fields = [
            "id",
            "title",
            "description",
            "amount",
            "currency",
            "number_of_awards",
            "application_start",
            "application_end",
            "status",
            "created_by",
            "created_by_name",
            "created_at",
            "updated_at",
            "published_at",
            "eligibility_criteria",
        ]

        read_only_fields = [
            "id",
            "created_by",
            "created_at",
            "updated_at",
            "published_at",
        ]

    def get_created_by_name(self, obj):

        if obj.created_by:
            return (
                obj.created_by.get_full_name()
                or obj.created_by.username
            )

        return None

    def validate(self, data):

        start_date = data.get(
            "application_start",
            getattr(self.instance, "application_start", None)
        )

        end_date = data.get(
            "application_end",
            getattr(self.instance, "application_end", None)
        )

        if start_date and end_date and end_date <= start_date:
            raise serializers.ValidationError({
                "application_end":
                    "Application end date must be later than the start date."
            })

        amount = data.get(
            "amount",
            getattr(self.instance, "amount", 0)
        )

        if amount < 0:
            raise serializers.ValidationError({
                "amount": "Scholarship amount cannot be negative."
            })

        number_of_awards = data.get(
            "number_of_awards",
            getattr(self.instance, "number_of_awards", 1)
        )

        if number_of_awards < 1:
            raise serializers.ValidationError({
                "number_of_awards":
                    "Number of awards must be at least 1."
            })

        return data