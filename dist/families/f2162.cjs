const {createElement}=require("react");
const {LinearCommunicationInboxArrowRight}=require("../icons/LinearCommunicationInboxArrowRight.cjs");
const styles={linear:LinearCommunicationInboxArrowRight};
function InboxArrowRight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.InboxArrowRight=InboxArrowRight;
