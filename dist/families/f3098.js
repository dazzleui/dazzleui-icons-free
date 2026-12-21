import {createElement} from "react";
import {LinearPeopleUserQuestionAlt1} from "../icons/LinearPeopleUserQuestionAlt1.js";
const styles={linear:LinearPeopleUserQuestionAlt1};
function UserQuestionAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {UserQuestionAlt1};
