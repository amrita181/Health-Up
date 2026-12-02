package healthbackend.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

public class ExerciseLogRequest {

    @JsonProperty("user_id")
    private String userId;

    @JsonProperty("body_part")
    private String bodyPart;

    private String exercise;

    public ExerciseLogRequest() {
    }

    public String getUserId() {
        return userId;
    }

    public void setUserId(String userId) {
        this.userId = userId;
    }

    public String getBodyPart() {
        return bodyPart;
    }

    public void setBodyPart(String bodyPart) {
        this.bodyPart = bodyPart;
    }

    public String getExercise() {
        return exercise;
    }

    public void setExercise(String exercise) {
        this.exercise = exercise;
    }
}