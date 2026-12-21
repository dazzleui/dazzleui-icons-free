const {createElement}=require("react");
const {LinearCommunicationMessageCircleDots}=require("../icons/LinearCommunicationMessageCircleDots.cjs");
const styles={linear:LinearCommunicationMessageCircleDots};
function MessageCircleDots({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MessageCircleDots=MessageCircleDots;
