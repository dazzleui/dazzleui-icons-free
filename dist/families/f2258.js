import {createElement} from "react";
import {LinearCommunicationMessageSquare} from "../icons/LinearCommunicationMessageSquare.js";
const styles={linear:LinearCommunicationMessageSquare};
function MessageSquare({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MessageSquare};
