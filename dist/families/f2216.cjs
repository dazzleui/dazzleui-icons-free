const {createElement}=require("react");
const {LinearCommunicationMessageCircleExclamation}=require("../icons/LinearCommunicationMessageCircleExclamation.cjs");
const styles={linear:LinearCommunicationMessageCircleExclamation};
function MessageCircleExclamation({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MessageCircleExclamation=MessageCircleExclamation;
