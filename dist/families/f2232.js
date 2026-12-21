import {createElement} from "react";
import {LinearCommunicationMessageCircleXmark} from "../icons/LinearCommunicationMessageCircleXmark.js";
const styles={linear:LinearCommunicationMessageCircleXmark};
function MessageCircleXmark({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MessageCircleXmark};
