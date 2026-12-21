const {createElement}=require("react");
const {LinearCommunicationMessageCircleNotification}=require("../icons/LinearCommunicationMessageCircleNotification.cjs");
const styles={linear:LinearCommunicationMessageCircleNotification};
function MessageCircleNotification({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MessageCircleNotification=MessageCircleNotification;
