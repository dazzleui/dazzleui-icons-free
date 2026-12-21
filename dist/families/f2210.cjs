const {createElement}=require("react");
const {LinearCommunicationMessageCircleArrowUp}=require("../icons/LinearCommunicationMessageCircleArrowUp.cjs");
const styles={linear:LinearCommunicationMessageCircleArrowUp};
function MessageCircleArrowUp({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MessageCircleArrowUp=MessageCircleArrowUp;
