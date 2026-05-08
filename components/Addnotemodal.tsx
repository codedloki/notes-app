import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Modal,
  TextInput,
} from "react-native";

const AddModal = ({
  modalvisible,
  setmodalvisible,
  addNote,
  note,
  setnote,
}) => {
  return (
    <View>
      <Modal
        visible={modalvisible}
        animationType="slide"
        transparent
        onRequestClose={() => {
          setmodalvisible(false);
        }}
      >
        <View style={styles.modeloverlay}>
          <View style={styles.modalcontent}>
            <Text style={styles.modaltitle}>Add new note</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter input ...."
              placeholderTextColor="#aaa"
              value={note}
              onChangeText={setnote}
            />
            <View style={styles.modalbutton}>
              <TouchableOpacity
                style={styles.cancelbutton}
                onPress={() => {
                  setmodalvisible(false);
                }}
              >
                <Text style={styles.cancelbuttontext}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.savebutton} onPress={addNote}>
                <Text style={styles.savebuttontext}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  modeloverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",

    justifyContent: "center",
    alignContent: "center",
    padding: 20,
  },
  modalcontent: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 10,
  },

  input: {
    padding: 20,
    borderWidth: 1,
    marginBottom: 10,
  },
  cancelbutton: {
    flex: 1,
    padding: 15,
    alignItems: "center",
    backgroundColor: "#808080",
    justifyContent: "center",
    marginBottom: 10,
  },
  cancelbuttontext: {
    fontSize: 18,
    color: "#fff",
  },

  savebutton: {
    flex: 1,
    backgroundColor: "#1F51FF",
    borderWidth: 1,
    padding: 15,
    alignItems: "center",
  },
  savebuttontext: {
    fontSize: 18,
    color: "#fff",
  },
  modaltitle: {
    fontSize: 20,
    textAlign: "center",
    paddingBottom: 10,
  },
  modalbutton: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
    marginTop: 10,
  },
});

export default AddModal;
