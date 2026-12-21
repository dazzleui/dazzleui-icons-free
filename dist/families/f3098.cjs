const {createElement}=require("react");
const {LinearPeopleUserQuestionAlt1}=require("../icons/LinearPeopleUserQuestionAlt1.cjs");
const styles={linear:LinearPeopleUserQuestionAlt1};
function UserQuestionAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.UserQuestionAlt1=UserQuestionAlt1;
