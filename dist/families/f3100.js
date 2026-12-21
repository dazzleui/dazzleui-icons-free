import {createElement} from "react";
import {LinearPeopleUserQuestion} from "../icons/LinearPeopleUserQuestion.js";
const styles={linear:LinearPeopleUserQuestion};
function UserQuestion({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {UserQuestion};
