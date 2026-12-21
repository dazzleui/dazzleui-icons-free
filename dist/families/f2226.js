import {createElement} from "react";
import {LinearCommunicationMessageCirclePencil} from "../icons/LinearCommunicationMessageCirclePencil.js";
const styles={linear:LinearCommunicationMessageCirclePencil};
function MessageCirclePencil({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MessageCirclePencil};
