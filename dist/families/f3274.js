import {createElement} from "react";
import {LinearTextFormattingHashtagLock} from "../icons/LinearTextFormattingHashtagLock.js";
const styles={linear:LinearTextFormattingHashtagLock};
function HashtagLock({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {HashtagLock};
