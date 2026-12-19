var maxPathSum = function(root) {
    let maxSum=Number.MIN_SAFE_INTEGER;
var dfs=function(root){
    if(root===null){
    return 0;
    }
    let left=Math.max(0,dfs(root.left));
    let right=Math.max(0,dfs(root.right));
    maxSum=Math.max(maxSum,left+right+root.val);
    return root.val+Math.max(left,right);
    }
    dfs(root);
    return maxSum
};