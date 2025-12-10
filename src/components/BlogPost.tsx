import type { Entrada } from "../types/entrada";
import PostContent from "./PostContent";
import TabsContent from "./TabsContent";

interface BlogPostProps {
    entradaMostrada : Entrada
};

function BlogPost( {entradaMostrada} : BlogPostProps) {
    return (<div>
        <PostContent entrada={entradaMostrada} />
        <TabsContent entradaMostrada={entradaMostrada} />
    </div>);
}

export default BlogPost;