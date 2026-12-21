const {createElement}=require("react");
const {LinearCommunicationInboxAlt1}=require("../icons/LinearCommunicationInboxAlt1.cjs");
const styles={linear:LinearCommunicationInboxAlt1};
function InboxAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.InboxAlt1=InboxAlt1;
