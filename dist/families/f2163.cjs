const {createElement}=require("react");
const {LinearCommunicationInboxArrowUp}=require("../icons/LinearCommunicationInboxArrowUp.cjs");
const styles={linear:LinearCommunicationInboxArrowUp};
function InboxArrowUp({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.InboxArrowUp=InboxArrowUp;
