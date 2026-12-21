const {createElement}=require("react");
const {LinearCommunicationMessageCircleCheck}=require("../icons/LinearCommunicationMessageCircleCheck.cjs");
const styles={linear:LinearCommunicationMessageCircleCheck};
function MessageCircleCheck({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MessageCircleCheck=MessageCircleCheck;
