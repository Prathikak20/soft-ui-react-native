import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  Alert,
  FlatList,
  KeyboardAvoidingView,
  Modal as RNModal,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { MaterialIcons } from "@expo/vector-icons";

import { useTheme } from "../hooks";
import { Block, Button, Input, Switch, Text } from "../components";

type UserStatus = "Active" | "Inactive";

type UserRow = {
  id: string;
  name: string;
  mobile: string;
  role: string;
  status: UserStatus;
  deleted_at: string | null;
};

const USER_KEY = "hims:user_master";

function makeId() {
  return `u_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function nowISO() {
  return new Date().toISOString();
}

async function loadUsers(): Promise<UserRow[]> {
  const raw = await AsyncStorage.getItem(USER_KEY);
  if (!raw) return [];
  return JSON.parse(raw);
}

async function saveUsers(rows: UserRow[]) {
  await AsyncStorage.setItem(USER_KEY, JSON.stringify(rows));
}

export default function UserList() {
  const { colors, sizes } = useTheme();

  const [rows, setRows] = useState<UserRow[]>([]);
  const [loading, setLoading] = useState(true);

  const [headerHeight, setHeaderHeight] = useState(220);

  const [query, setQuery] = useState("");
  const [showDeleted, setShowDeleted] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [role, setRole] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [error, setError] = useState("");

  const refresh = useCallback(async () => {
    setLoading(true);
    const data = await loadUsers();
    setRows(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const filtered = useMemo(() => {
    const base = showDeleted
      ? rows.filter((r) => r.deleted_at)
      : rows.filter((r) => !r.deleted_at);

    return base.filter((r) =>
      r.name.toLowerCase().includes(query.toLowerCase())
    );
  }, [rows, query, showDeleted]);

  const openAdd = () => {
    setEditingId(null);
    setName("");
    setMobile("");
    setRole("");
    setIsActive(true);
    setError("");
    setModalOpen(true);
  };

  const openEdit = (row: UserRow) => {
    setEditingId(row.id);
    setName(row.name);
    setMobile(row.mobile);
    setRole(row.role);
    setIsActive(row.status === "Active");
    setError("");
    setModalOpen(true);
  };

  const onSave = async () => {
    if (mobile.length !== 10) {
      setError("Mobile number must be exactly 10 digits");
      return;
    }

    if (!name.trim()) {
      setError("Name is required");
      return;
    }

    const status: UserStatus = isActive ? "Active" : "Inactive";

    let updated: UserRow[];

    if (!editingId) {
      const newUser: UserRow = {
        id: makeId(),
        name,
        mobile,
        role,
        status,
        deleted_at: null,
      };
      updated = [newUser, ...rows];
    } else {
      updated = rows.map((r) =>
        r.id === editingId ? { ...r, name, mobile, role, status } : r
      );
    }

    await saveUsers(updated);
    setRows(updated);
    setModalOpen(false);
  };

  const toggleStatus = async (row: UserRow) => {
    const nextStatus: UserStatus =
      row.status === "Active" ? "Inactive" : "Active";

    const updated = rows.map((r) =>
      r.id === row.id ? { ...r, status: nextStatus } : r
    );

    await saveUsers(updated);
    setRows(updated);
  };

  const softDelete = async (row: UserRow) => {
    Alert.alert("Confirm", "Soft delete this user?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          const updated = rows.map((r) =>
            r.id === row.id
              ? { ...r, deleted_at: nowISO(), status: "Inactive" as UserStatus }
              : r
          );
          await saveUsers(updated);
          setRows(updated);
        },
      },
    ]);
  };

  const restore = async (row: UserRow) => {
    const updated = rows.map((r) =>
      r.id === row.id ? { ...r, deleted_at: null } : r
    );
    await saveUsers(updated);
    setRows(updated);
  };

  const permanentDelete = async (row: UserRow) => {
  Alert.alert("Permanent Delete", "This will permanently delete the user. Continue?", [
    { text: "Cancel", style: "cancel" },
    {
      text: "Delete",
      style: "destructive",
      onPress: async () => {
        const updated = rows.filter((r) => r.id !== row.id);
        await saveUsers(updated);
        setRows(updated);
      },
    },
  ]);
};

  const StatusPill = ({ status }: { status: UserStatus }) => (
    <View
      style={[
        styles.pill,
        {
          backgroundColor:
            status === "Active" ? colors.primary : colors.gray,
        },
      ]}
    >
      <Text size={12} color={colors.white} semibold>
        {status}
      </Text>
    </View>
  );

  const renderRow = ({ item, index }: any) => {
    const isDeleted = !!item.deleted_at;

    return (
      <View
        style={[
          styles.row,
          {
            borderColor: colors.gray,
            opacity: isDeleted ? 0.5 : 1,
          },
        ]}
      >
        <Text style={{ width: 40 }}>{index + 1}</Text>

        <View style={{ flex: 1 }}>
          <Text semibold>{item.name}</Text>
          <Text size={12}>{item.mobile}</Text>
          <Text size={12}>{item.role}</Text>
        </View>

        <View style={{ width: 100 }}>
          <StatusPill status={item.status} />
        </View>











        {/* <View
          style={{
            width: 90,
            flexDirection: "row",
            justifyContent: "flex-end",
          }}
        >
          {!isDeleted ? (
            <>
              <TouchableOpacity
                style={{ marginRight: 12 }}
                onPress={() => openEdit(item)}
              >
                <MaterialIcons
                  name="edit"
                  size={20}
                  color={colors.primary}
                />
              </TouchableOpacity>

              <TouchableOpacity
                style={{ marginRight: 12 }}
                onPress={() => toggleStatus(item)}
              >
                <MaterialIcons
                  name="sync"
                  size={20}
                  color={colors.text}
                />
              </TouchableOpacity>

              <TouchableOpacity onPress={() => softDelete(item)}>
                <MaterialIcons
                  name="delete"
                  size={20}
                  color={colors.danger}
                />
              </TouchableOpacity>
            </>
          ) : (
            <TouchableOpacity onPress={() => restore(item)}>
              <MaterialIcons
                name="restore"
                size={20}
                color={colors.primary}
              />
            </TouchableOpacity>
          )}
        </View> 
        
        */}
<View
  style={{
    width: 90,
    flexDirection: "row",
    justifyContent: "flex-end",
  }}
>
  {!isDeleted ? (
    <>
      <TouchableOpacity
        style={{ marginRight: 12 }}
        onPress={() => openEdit(item)}
      >
        <MaterialIcons name="edit" size={20} color={colors.primary} />
      </TouchableOpacity>

      <TouchableOpacity
        style={{ marginRight: 12 }}
        onPress={() => toggleStatus(item)}
      >
        <MaterialIcons name="sync" size={20} color={colors.text} />
      </TouchableOpacity>

      <TouchableOpacity onPress={() => softDelete(item)}>
        <MaterialIcons name="delete" size={20} color={colors.danger} />
      </TouchableOpacity>
    </>
  ) : (
    <>
      {/* Restore */}
      <TouchableOpacity
        style={{ marginRight: 12 }}
        onPress={() => restore(item)}
      >
        <MaterialIcons name="restore" size={20} color={colors.primary} />
      </TouchableOpacity>

      {/* Permanent Delete */}
      <TouchableOpacity onPress={() => permanentDelete(item)}>
        <MaterialIcons name="delete-forever" size={22} color={colors.danger} />
      </TouchableOpacity>
    </>
  )}
</View>












      </View>
    );
  };

  return (
    <Block safe style={{ flex: 1, backgroundColor: colors.background }}>

      {/* FIXED HEADER */}
      <View
        style={[styles.headerFixed, { backgroundColor: colors.background }]}
        onLayout={(e) => {
          const h = e.nativeEvent.layout.height;
          if (h && Math.abs(h - headerHeight) > 2) {
            setHeaderHeight(h);
          }
        }}
      >
        <Block padding={sizes.m} style={{ paddingTop: sizes.xl }}>

          <Block row justify="space-between" align="center">
            <Block flex={1}>
              <Text h4 semibold>
                User Master
              </Text>
            </Block>

            <Button primary onPress={openAdd} style={{ borderRadius: 35, paddingHorizontal: 20 }}>
              <Text semibold color={colors.white}>
                + Add User
              </Text>
            </Button>
          </Block>

          <Block row marginTop={sizes.m} align="center">
            <Block flex={1} marginRight={10}>
              <Input
                placeholder="Search user..."
                value={query}
                onChangeText={setQuery}
              />
            </Block>

            <Block row align="center">
              <Text size={12} marginRight={8}>
                Show Deleted
              </Text>
              <Switch checked={showDeleted} onPress={setShowDeleted} />
            </Block>
          </Block>

          <View style={[styles.tableHeader, { borderColor: colors.gray }]}>
            <Text style={{ width: 40 }}>SL</Text>
            <Text style={{ flex: 1 }}>User</Text>
            <Text style={{ width: 100 }}>Status</Text>
            <Text style={{ width: 90, textAlign: "right" }}>
              Actions
            </Text>
          </View>
        </Block>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={renderRow}
        contentContainerStyle={{
          paddingTop: headerHeight + 10,
          paddingHorizontal: sizes.m,
          paddingBottom: 120,
        }}
        showsVerticalScrollIndicator={false}
      />

<RNModal visible={modalOpen} transparent animationType="slide">
  <View style={styles.modalOverlay}>
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <SafeAreaView>
        <View style={styles.modalCard}>
          <ScrollView>

            <Text h5 semibold>
              {editingId ? "Edit User" : "Add User"}
            </Text>

            <Input
              placeholder="Name"
              value={name}
              onChangeText={setName}
              marginTop={sizes.m}
            />

            <Input
              placeholder="Mobile (10 digits)"
              value={mobile}
              keyboardType="numeric"
              maxLength={10}
              onChangeText={(text) => {
                const cleaned = text.replace(/[^0-9]/g, "");
                setMobile(cleaned);
              }}
              marginTop={sizes.m}
            />

            {error !== "" && (
              <Text size={12} color={colors.danger} marginTop={6}>
                {error}
              </Text>
            )}

            <Input
              placeholder="Role"
              value={role}
              onChangeText={setRole}
              marginTop={sizes.m}
            />

            <Block row justify="space-between" marginTop={sizes.m}>
              <Text>Status</Text>
              <Switch checked={isActive} onPress={setIsActive} />
            </Block>

            <Block row justify="space-between" marginTop={sizes.l}>
              <Button
                gray
                onPress={() => setModalOpen(false)}
                style={{ flex: 1, marginRight: 10 }}
              >
                <Text semibold>Cancel</Text>
              </Button>

              <Button
                primary
                onPress={onSave}
                style={{ flex: 1, marginLeft: 10 }}
              >
                <Text semibold color={colors.white}>
                  {editingId ? "Update" : "Save"}
                </Text>
              </Button>
            </Block>

          </ScrollView>
        </View>
      </SafeAreaView>
    </KeyboardAvoidingView>
  </View>
</RNModal>


    </Block>
  );
}

const styles = StyleSheet.create({
  headerFixed: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 999,
    elevation: 12,
  },
  tableHeader: {
    flexDirection: "row",
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderRadius: 12,
    marginTop: 16,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    borderWidth: 1,
    borderRadius: 14,
    marginBottom: 12,
    backgroundColor: "#fff",
  },
  pill: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  modalOverlay: {
  flex: 1,
  justifyContent: "flex-end",
  backgroundColor: "rgba(0,0,0,0.35)",
},
modalCard: {
  backgroundColor: "#fff",
  borderTopLeftRadius: 18,
  borderTopRightRadius: 18,
  padding: 20,
},
});