import {createElement} from "react";
import {LinearCommunicationMessageCirclePlus} from "../icons/LinearCommunicationMessageCirclePlus.js";
const styles={linear:LinearCommunicationMessageCirclePlus};
function MessageCirclePlus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MessageCirclePlus};
