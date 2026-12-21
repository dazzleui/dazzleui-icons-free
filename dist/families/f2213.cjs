const {createElement}=require("react");
const {LinearCommunicationMessageCircleChat}=require("../icons/LinearCommunicationMessageCircleChat.cjs");
const styles={linear:LinearCommunicationMessageCircleChat};
function MessageCircleChat({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MessageCircleChat=MessageCircleChat;
