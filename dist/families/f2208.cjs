const {createElement}=require("react");
const {LinearCommunicationMailbox}=require("../icons/LinearCommunicationMailbox.cjs");
const styles={linear:LinearCommunicationMailbox};
function Mailbox({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Mailbox=Mailbox;
