const {createElement}=require("react");
const {LinearCodingCodePullRequestClosed}=require("../icons/LinearCodingCodePullRequestClosed.cjs");
const styles={linear:LinearCodingCodePullRequestClosed};
function CodePullRequestClosed({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CodePullRequestClosed=CodePullRequestClosed;
