const {createElement}=require("react");
const {LinearCommunicationInboxExclamation}=require("../icons/LinearCommunicationInboxExclamation.cjs");
const styles={linear:LinearCommunicationInboxExclamation};
function InboxExclamation({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.InboxExclamation=InboxExclamation;
