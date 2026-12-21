const {createElement}=require("react");
const {LinearCommunicationMessageCircleQuestion}=require("../icons/LinearCommunicationMessageCircleQuestion.cjs");
const styles={linear:LinearCommunicationMessageCircleQuestion};
function MessageCircleQuestion({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MessageCircleQuestion=MessageCircleQuestion;
