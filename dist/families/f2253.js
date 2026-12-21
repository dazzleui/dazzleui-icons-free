import {createElement} from "react";
import {LinearCommunicationMessageSquareQuestion} from "../icons/LinearCommunicationMessageSquareQuestion.js";
const styles={linear:LinearCommunicationMessageSquareQuestion};
function MessageSquareQuestion({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MessageSquareQuestion};
