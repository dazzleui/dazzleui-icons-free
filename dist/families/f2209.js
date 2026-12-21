import {createElement} from "react";
import {LinearCommunicationMessageCircleArrowDown} from "../icons/LinearCommunicationMessageCircleArrowDown.js";
const styles={linear:LinearCommunicationMessageCircleArrowDown};
function MessageCircleArrowDown({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MessageCircleArrowDown};
