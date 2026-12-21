const {createElement}=require("react");
const {LinearCommunicationInboxAlt2}=require("../icons/LinearCommunicationInboxAlt2.cjs");
const styles={linear:LinearCommunicationInboxAlt2};
function InboxAlt2({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.InboxAlt2=InboxAlt2;
