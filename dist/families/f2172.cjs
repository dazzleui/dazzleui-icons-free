const {createElement}=require("react");
const {LinearCommunicationInbox}=require("../icons/LinearCommunicationInbox.cjs");
const styles={linear:LinearCommunicationInbox};
function Inbox({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Inbox=Inbox;
