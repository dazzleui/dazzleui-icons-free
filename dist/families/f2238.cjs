const {createElement}=require("react");
const {LinearCommunicationMessageSquareChat}=require("../icons/LinearCommunicationMessageSquareChat.cjs");
const styles={linear:LinearCommunicationMessageSquareChat};
function MessageSquareChat({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MessageSquareChat=MessageSquareChat;
