import {createElement} from "react";
import {LinearCommunicationMessageCircleQuestion} from "../icons/LinearCommunicationMessageCircleQuestion.js";
const styles={linear:LinearCommunicationMessageCircleQuestion};
function MessageCircleQuestion({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MessageCircleQuestion};
