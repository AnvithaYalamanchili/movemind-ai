
package com.movemind.auth_service.dto.response;

public class LoginResponse {

    private String accessToken;
    private String tokenType;
    private String id;
    private String fullName;
    private String email;

    public LoginResponse(String accessToken, String id,
            String fullName, String email) {
        this.accessToken = accessToken;
        this.tokenType = "Bearer";
        this.id = id;
        this.fullName = fullName;
        this.email = email;
    }

    public String getAccessToken() {
        return accessToken;
    }

    public String getTokenType() {
        return tokenType;
    }

    public String getId() {
        return id;
    }

    public String getFullName() {
        return fullName;
    }

    public String getEmail() {
        return email;
    }
}
