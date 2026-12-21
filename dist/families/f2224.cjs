const {createElement}=require("react");
const {LinearCommunicationMessageCircleMedical}=require("../icons/LinearCommunicationMessageCircleMedical.cjs");
const styles={linear:LinearCommunicationMessageCircleMedical};
function MessageCircleMedical({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MessageCircleMedical=MessageCircleMedical;
