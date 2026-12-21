import {createElement} from "react";
import {LinearTextFormattingHashtag} from "../icons/LinearTextFormattingHashtag.js";
const styles={linear:LinearTextFormattingHashtag};
function Hashtag({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Hashtag};
