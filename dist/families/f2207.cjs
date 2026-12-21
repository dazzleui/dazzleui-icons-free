const {createElement}=require("react");
const {LinearCommunicationMailboxAlt}=require("../icons/LinearCommunicationMailboxAlt.cjs");
const styles={linear:LinearCommunicationMailboxAlt};
function MailboxAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MailboxAlt=MailboxAlt;
