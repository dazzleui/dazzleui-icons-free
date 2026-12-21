import {createElement} from "react";
import {LinearCommunicationMessageCircleBlock} from "../icons/LinearCommunicationMessageCircleBlock.js";
const styles={linear:LinearCommunicationMessageCircleBlock};
function MessageCircleBlock({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MessageCircleBlock};
