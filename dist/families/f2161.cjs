const {createElement}=require("react");
const {LinearCommunicationInboxArrowLeft}=require("../icons/LinearCommunicationInboxArrowLeft.cjs");
const styles={linear:LinearCommunicationInboxArrowLeft};
function InboxArrowLeft({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.InboxArrowLeft=InboxArrowLeft;
