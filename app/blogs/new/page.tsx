import { getUsers } from "@/app/services/users"
import { createBlog } from "../../actions/blogs"
import { Suspense } from "react"

const UserSelect = async () => {
    const users = await getUsers()

    return (
        <select name="userId" required>
            {users.map((user) => (
                <option key={user.id} value={user.id}>
                    {user.name}
                </option>
            ))}
        </select>
    )
}

const NewBlog = () => {
    return (
        <div>
            <h2>Create a blog</h2>
            <form action={createBlog}>
                <div>
                    <label>
                        Title
                        <input type="text" name="title" required />
                    </label>
                </div>
                <div>
                    <label>
                        User
                        <Suspense fallback={<span> loading users...</span>}>
                            <UserSelect />
                        </Suspense>
                    </label>
                </div>
                <div>
                    <label>
                        Url
                        <input type="text" name="url" required />
                    </label>
                </div>
                <button type="submit">Create</button>
            </form>
        </div>
    )
}

export default NewBlog