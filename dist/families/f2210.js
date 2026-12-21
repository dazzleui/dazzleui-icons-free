import {createElement} from "react";
import {LinearCommunicationMessageCircleArrowUp} from "../icons/LinearCommunicationMessageCircleArrowUp.js";
const styles={linear:LinearCommunicationMessageCircleArrowUp};
function MessageCircleArrowUp({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MessageCircleArrowUp};
