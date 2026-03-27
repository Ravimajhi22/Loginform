export const loginUser = async (email: string, password: string) => {
  try {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/api/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    return {
      status: res.status,
      data,
    };

  } catch (error) {
    return {
      status: 500,
      data: { message: "Server error ❌" },
    };
  }
};