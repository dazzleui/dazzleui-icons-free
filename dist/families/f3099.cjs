const {createElement}=require("react");
const {LinearPeopleUserQuestionAlt}=require("../icons/LinearPeopleUserQuestionAlt.cjs");
const styles={linear:LinearPeopleUserQuestionAlt};
function UserQuestionAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.UserQuestionAlt=UserQuestionAlt;
