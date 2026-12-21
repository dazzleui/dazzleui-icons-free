const {createElement}=require("react");
const {LinearCodingCodePullRequest}=require("../icons/LinearCodingCodePullRequest.cjs");
const styles={linear:LinearCodingCodePullRequest};
function CodePullRequest({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CodePullRequest=CodePullRequest;
