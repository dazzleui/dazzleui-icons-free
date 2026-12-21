import {createElement} from "react";
import {LinearPeopleUserQuestionAlt} from "../icons/LinearPeopleUserQuestionAlt.js";
const styles={linear:LinearPeopleUserQuestionAlt};
function UserQuestionAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {UserQuestionAlt};
