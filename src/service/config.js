import axios from "axios";

const Base_URL = "https://movienew.cybersoft.edu.vn/api";

// Kiểm tra lại TokenCybersoft, đảm bảo nó còn hiệu lực
const adminToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9uYW1lIjoiaGlldSIsImh0dHA6Ly9zY2hlbWFzLnhtbHNvYXAub3JnL3dzLzIwMDUvMDUvaWRlbnRpdHkvY2xhaW1zL2VtYWlsYWRkcmVzcyI6ImhpZXVAZ21haWwuY29tIiwiaHR0cDovL3NjaGVtYXMubWljcm9zb2Z0LmNvbS93cy8yMDA4LzA2L2lkZW50aXR5L2NsYWltcy9yb2xlIjpbIktoYWNoSGFuZyIsImhpZXVAZ21haWwuY29tIiwiR1AwMCJdLCJuYmYiOjE3NTU1MDc5MDUsImV4cCI6MTc1NTUxMTUwNX0.TdUS9ItITGd4iy2guYW-Ki9Tc84GUbAkMz4wQG3JUDA";

export const axiosCustom = axios.create({
    headers: {
        Authorization: `Bearer ${adminToken}`,

        TokenCybersoft:
            "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0ZW5Mb3AiOiJCb290Y2FtcCA4NSIsIkhldEhhblN0cmluZyI6IjExLzAyLzIwMjYiLCJIZXRIYW5UaW1lIjoiMTc3MDc2ODAwMDAwMCIsIm5iZiI6MTc0MzAxMjAwMCwiZXhwIjoxNzcwOTE5MjAwfQ._5a1o_PuNL8CuHuGdsi1TABKYJwuMsnG5uSKAILfaY8",
        
    },
    baseURL: Base_URL,
})