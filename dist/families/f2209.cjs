const {createElement}=require("react");
const {LinearCommunicationMessageCircleArrowDown}=require("../icons/LinearCommunicationMessageCircleArrowDown.cjs");
const styles={linear:LinearCommunicationMessageCircleArrowDown};
function MessageCircleArrowDown({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MessageCircleArrowDown=MessageCircleArrowDown;
