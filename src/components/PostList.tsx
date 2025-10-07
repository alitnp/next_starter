import { FC } from "react";

const postEndpointUrl =
	"https://jsonplaceholder.typicode.com/posts";
type Post = {
	userId: number;
	id: number;
	title: string;
	body: string;
};

const PostList: FC = () => {
	return (
		<div>
			<h1 className="text-5xl font-bold">Post List</h1>
		</div>
	);
};

export default PostList;
