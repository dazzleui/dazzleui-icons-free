const {createElement}=require("react");
const {LinearCommunicationMessageSquareLock}=require("../icons/LinearCommunicationMessageSquareLock.cjs");
const styles={linear:LinearCommunicationMessageSquareLock};
function MessageSquareLock({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MessageSquareLock=MessageSquareLock;
