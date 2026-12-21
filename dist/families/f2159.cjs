const {createElement}=require("react");
const {LinearCommunicationInboxAlt}=require("../icons/LinearCommunicationInboxAlt.cjs");
const styles={linear:LinearCommunicationInboxAlt};
function InboxAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.InboxAlt=InboxAlt;
