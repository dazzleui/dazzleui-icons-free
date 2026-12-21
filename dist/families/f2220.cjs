const {createElement}=require("react");
const {LinearCommunicationMessageCircleLinesAlt}=require("../icons/LinearCommunicationMessageCircleLinesAlt.cjs");
const styles={linear:LinearCommunicationMessageCircleLinesAlt};
function MessageCircleLinesAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MessageCircleLinesAlt=MessageCircleLinesAlt;
