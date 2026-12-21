import {createElement} from "react";
import {LinearCodingCodePullRequestClosed} from "../icons/LinearCodingCodePullRequestClosed.js";
const styles={linear:LinearCodingCodePullRequestClosed};
function CodePullRequestClosed({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CodePullRequestClosed};
