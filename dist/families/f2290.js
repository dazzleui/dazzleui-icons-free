import {createElement} from "react";
import {LinearCommunicationSend} from "../icons/LinearCommunicationSend.js";
const styles={linear:LinearCommunicationSend};
function Send({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Send};
