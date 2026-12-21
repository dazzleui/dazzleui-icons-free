const {createElement}=require("react");
const {LinearCommunicationMessageSquareExclamation}=require("../icons/LinearCommunicationMessageSquareExclamation.cjs");
const styles={linear:LinearCommunicationMessageSquareExclamation};
function MessageSquareExclamation({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MessageSquareExclamation=MessageSquareExclamation;
